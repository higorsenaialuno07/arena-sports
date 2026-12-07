module.exports = async function handler(req, res) {
  try {
    // 1. Tenta primeiro a API Futebol (troque pela sua chave live_ se tiver)
    const apiFutebol = await fetch('https://api-futebol.com.br', {
      headers: {
        Authorization: 'Bearer test_111c9c75859d52d3fc8ef9314caaea',
      },
    });

    if (apiFutebol.ok) {
      const data = await apiFutebol.json();
      if (Array.isArray(data) && data.length > 0) {
        res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate');
        return res.status(200).json(data);
      }
    }

    // 2. Segunda fonte: API pública da ESPN
    const espnRes = await fetch('https://espn.com');
    if (espnRes.ok) {
      const espnJson = await espnRes.json();
      const entries = espnJson?.children?.[0]?.standings?.entries || espnJson?.standings?.entries;

      if (Array.isArray(entries) && entries.length > 0) {
        const tabela = entries.map((item, index) => {
          const stats = item.stats || [];
          const getStat = (name) => stats.find((s) => s.name === name)?.value ?? 0;

          return {
            posicao: getStat('rank') || index + 1,
            pontos: getStat('points'),
            jogos: getStat('gamesPlayed'),
            vitorias: getStat('wins'),
            saldo_gols: getStat('pointDifferential'),
            time: {
              nome_popular: item.team?.shortDisplayName || item.team?.name || 'Clube',
              escudo: item.team?.logos?.[0]?.href || '',
            },
          };
        }).sort((a, b) => a.posicao - b.posicao);

        res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate');
        return res.status(200).json(tabela);
      }
    }

    // 3. Se ambas falharem, retorna o motivo exato no console em vez de quebrar com 500
    return res.status(502).json({
      error: 'Fontes indisponíveis no momento',
      statusApiFutebol: apiFutebol.status,
      statusEspn: espnRes.status,
    });

  } catch (error) {
    return res.status(500).json({
      error: 'Erro interno no servidor',
      detalhe: error.message,
    });
  }
};

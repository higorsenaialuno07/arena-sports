// api/tabela.js
module.exports = async function handler(req, res) {
  const apiUrl = 'https://api-futebol.com.br';
  const apiToken = 'test_111c9c75859d52d3fc8ef9314caaea'; // Lembre-se de trocar pela sua chave live_ no painel

  try {
    const response = await fetch(apiUrl, {
      headers: {
        Authorization: `Bearer ${apiToken}`,
      },
    });

    if (response.ok) {
      const data = await response.json();
      res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate');
      return res.status(200).json(data);
    }

    // Fallback automático caso a chave test_ não tenha permissão no Brasileirão
    const espnResponse = await fetch('https://espn.com');
    const espnJson = await espnResponse.json();
    const entries = espnJson.children[0].standings.entries;

    const tabelaFallback = entries.map((item) => {
      const getStat = (name) => item.stats.find((s) => s.name === name)?.value ?? 0;
      return {
        posicao: getStat('rank'),
        pontos: getStat('points'),
        jogos: getStat('gamesPlayed'),
        vitorias: getStat('wins'),
        saldo_gols: getStat('pointDifferential'),
        time: {
          nome_popular: item.team.shortDisplayName,
          escudo: item.team.logos?.[0]?.href || '',
        },
      };
    }).sort((a, b) => a.posicao - b.posicao);

    res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate');
    return res.status(200).json(tabelaFallback);

  } catch (error) {
    return res.status(500).json({ error: 'Erro interno ao buscar tabela' });
  }
};

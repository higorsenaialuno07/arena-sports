// api/tabela.js
export default async function handler(req, res) {
  const apiUrl = 'https://api-futebol.com.br';
  const apiToken = 'test_111c9c75859d52d3fc8ef9314caaea'; // Substitua pela sua chave

  try {
    const response = await fetch(apiUrl, {
      headers: {
        Authorization: `Bearer ${apiToken}`,
      },
    });

    if (!response.ok) {
      return res.status(response.status).json({ error: 'Erro na API externa' });
    }

    const data = await response.json();
    
    // Libera o acesso para o seu front-end e guarda cache por 10 minutos
    res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate');
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ error: 'Erro interno ao buscar tabela' });
  }
}

const express = require('express');
const axios = require('axios');
const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => res.render('index'));

app.post('/search', async (req, res) => {
    const query = req.body.query;
    const accessKey = 'ETFa6qOG-8DCkN0mP70V0X08_frfE32YVfhfNV4ZSyw';

    try {
        const response = await axios.get('https://api.unsplash.com/search/photos', {
            params: { query, per_page: 20 },
            headers: { Authorization: `Client-ID ${accessKey}` }
        });
        res.render('results', { images: response.data.results, query });
    } catch (err) {
        console.error(err);
        res.send('Có lỗi xảy ra.');
    }
});

app.listen(PORT, () => console.log(`Server chạy: http://localhost:${PORT}`));

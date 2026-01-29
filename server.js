const express = require('express');
const cors = require('cors');
const path = require('path');
const https = require('https');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Helper function to fetch data
function fetchData(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

// API routes
app.get('/api/articles', async (req, res) => {
  try {
    const SHEETDB_URL = process.env.SHEETDB_API_URL || 'https://sheetdb.io/api/v1/3m0tziic2ns4n';
    
    // Fetch from SheetDB API
    const data = await fetchData(SHEETDB_URL);
    
    // Check if SheetDB returned an error
    if (data.error || !Array.isArray(data) || data.length === 0) {
      console.log('SheetDB error or empty data, using sample data:', data.error || 'Empty response');
      throw new Error('Invalid SheetDB response');
    }

    // Transform SheetDB data to article format
    // Expected columns from sheet: id, category, title, excerpt, author, readTime, image, featured
    const articles = data.map((row, index) => ({
      id: row.id ? Number.parseInt(row.id) : index + 1,
      category: row.category || 'LIFESTYLE',
      title: row.title || 'Untitled Article',
      excerpt: row.excerpt || '',
      author: row.author || '',
      readTime: row.readTime || '5 MIN READ',
      image: row.image || 'default',
      featured: row.featured === 'TRUE' || row.featured === 'true' || row.featured === '1' || row.featured === true
    }));

    res.json(articles);
  } catch (error) {
    console.error('Error fetching from SheetDB:', error.message);
    // Return sample data on error
    const sampleArticles = [
      {
        id: 1,
        category: 'POLITICS',
        title: 'The response has been huge says Jenna.',
        excerpt: 'A wonderful serenity has taken possession of my entire soul.',
        author: 'JOHN MULLER',
        readTime: '10 MIN READ',
        image: 'main',
        featured: true
      },
      {
        id: 2,
        category: 'LIFESTYLE',
        title: 'The response has been huge says Jenna Mekks.',
        excerpt: 'A wonderful serenity has taken possession of my entire soul, like these sweet mornings of spring which I enjoy with my whole heart.',
        readTime: '10 MIN READ',
        image: 'city',
        featured: false
      },
      {
        id: 3,
        category: 'LIFESTYLE',
        title: 'The response has been huge.',
        excerpt: '',
        author: '',
        readTime: '10 MIN READ',
        image: 'winter',
        featured: false
      },
      {
        id: 4,
        category: 'LIFESTYLE',
        title: 'Another great article.',
        excerpt: '',
        author: '',
        readTime: '5 MIN READ',
        image: 'default',
        featured: false
      }
    ];
    res.json(sampleArticles);
  }
});

// Serve static files from React app in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'client/build')));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

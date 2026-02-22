const http = require('http');

const test = (options, data) => {
    return new Promise((resolve, reject) => {
        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', chunk => body += chunk);
            res.on('end', () => resolve({ status: res.statusCode, body }));
        });
        req.on('error', reject);
        if (data) req.write(JSON.stringify(data));
        req.end();
    });
};

async function runTests() {
    console.log("--- Testing GET /api/movies ---");
    const getAll = await test({ host: 'localhost', port: 3000, path: '/api/movies', method: 'GET' });
    console.log(`Status: ${getAll.status}, Body: ${getAll.body}`);

    console.log("\n--- Testing GET /api/movies/1 ---");
    const getOne = await test({ host: 'localhost', port: 3000, path: '/api/movies/1', method: 'GET' });
    console.log(`Status: ${getOne.status}, Body: ${getOne.body}`);

    console.log("\n--- Testing POST /api/movies ---");
    const data = {
        title: "Mersal",
        actor: "Thalapathy Vijay",
        director: "Atlee",
        language: "Tamil",
        releaseYear: 2017,
        genre: "Action"
    };
    const post = await test({
        host: 'localhost',
        port: 3000,
        path: '/api/movies',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
    }, data);
    console.log(`Status: ${post.status}, Body: ${post.body}`);

    console.log("\n--- Testing GET /api/movies again ---");
    const getAll2 = await test({ host: 'localhost', port: 3000, path: '/api/movies', method: 'GET' });
    console.log(`Status: ${getAll2.status}, Body: ${getAll2.body}`);
}

runTests().catch(console.error);

const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const app = require('./server');

let server, base;
before(async () => {
    await new Promise(resolve => {
        server = app.listen(0, '127.0.0.1', resolve);
    });
    base = 'http://127.0.0.1:' + server.address().port;
});
after(async () => {
    await new Promise(resolve => server.close(resolve));
});

test('GET / returns HTML and CSS is available', async () => {
    const response = await fetch(base);
    assert.equal(response.status, 200);
    assert.match(await response.text(), /id="bmi-form"/);
    assert.equal((await fetch(base + '/style.css')).status, 200);
    assert.equal((await fetch(base + '/script.js')).status, 200);
});

function post(body) {
    return fetch(base + '/calculate-bmi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
    });
}

test('POST returns correct JSON with status 200', async () => {
    const response = await post({ weight: 70, height: 1.75 });
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), {
        bmi: '22.86', category: 'Normal weight', color: 'normal'
    });
});

test('POST rejects invalid and missing input with status 400', async () => {
    for (const body of [{}, { weight: -1, height: 1.75 },
        { weight: 70, height: 0 }, { weight: 'abc', height: 1.75 },
        { weight: true, height: 1 }, { weight: [70], height: 1.75 },
        { weight: 70, height: 'Infinity' }, { weight: 70, height: null }]) {
        const response = await post(body);
        assert.equal(response.status, 400);
        assert.ok((await response.json()).error);
    }
});

test('unknown route returns status 404', async () => {
    const response = await fetch(base + '/unknown');
    assert.equal(response.status, 404);
    assert.ok((await response.json()).error);
});

test('malformed JSON returns status 400', async () => {
    const response = await fetch(base + '/calculate-bmi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: '{'
    });
    assert.equal(response.status, 400);
    assert.ok((await response.json()).error);
});

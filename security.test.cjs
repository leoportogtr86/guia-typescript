const test = require('node:test');
const assert = require('node:assert/strict');
test('ts-node evaluates a synthetic typed expression', () => {
    const service = require('ts-node').create({ compilerOptions: { module:'CommonJS' } });
    const output=service.compile('const x: number = 2; exports.value=x+3;', 'fixture.ts');
    const exports = {};
    new Function('exports',output)(exports);
    assert.equal(exports.value,5);
});

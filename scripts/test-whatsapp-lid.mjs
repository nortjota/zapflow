/**
 * Contato que chegou por conversa @lid (sem o número real) recebe a resposta no JID @lid,
 * não em "<dígitos do LID>@s.whatsapp.net".
 *   NODE_ENV=test ZAPFLOW_TEST_MEMORY=1 node scripts/test-whatsapp-lid.mjs
 */
import assert from 'node:assert/strict';

if (process.env.NODE_ENV !== 'test' || process.env.ZAPFLOW_TEST_MEMORY !== '1') {
  throw new Error('Execute com NODE_ENV=test ZAPFLOW_TEST_MEMORY=1 para usar o banco isolado em memória.');
}

const { jidForPhone, rememberJid } = await import('../server/baileys.mjs');

assert.equal(jidForPhone('5566900000040'), '5566900000040@s.whatsapp.net', 'número normal: JID de telefone');
assert.equal(jidForPhone('+55 (66) 90000-0040'), '5566900000040@s.whatsapp.net', 'aceita número formatado');
assert.equal(jidForPhone('61993349560'), '5561993349560@s.whatsapp.net', 'celular sem 55 (DDD + número): ganha o 55');
assert.equal(jidForPhone('(11) 3333-4444'), '551133334444@s.whatsapp.net', 'fixo sem 55: ganha o 55');
assert.equal(jidForPhone('5561993349560'), '5561993349560@s.whatsapp.net', 'número com 55 fica igual');
assert.equal(jidForPhone('+1 415 555 0123'), '14155550123@s.whatsapp.net', 'número estrangeiro não ganha 55');

rememberJid('123456789012345', '123456789012345@lid');
assert.equal(jidForPhone('123456789012345'), '123456789012345@lid', 'contato @lid: responde no JID @lid');

console.log('✅ Resposta para contato @lid vai para o JID certo.');

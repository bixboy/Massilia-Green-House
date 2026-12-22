import assert from 'node:assert/strict';
import { test } from 'node:test';
import { addDays, countNights, quote, today } from '../src/lib/stay.ts';

test('compte les nuits, y compris aux changements d’heure, de mois et d’année', () => {
  assert.equal(countNights('2027-03-27', '2027-03-30'), 3);
  assert.equal(countNights('2027-10-30', '2027-11-01'), 2);
  assert.equal(countNights('2027-12-31', '2028-01-01'), 1);
  assert.equal(countNights('2028-02-28', '2028-03-01'), 2);
});

test('refuse les dates absentes, identiques ou inversées', () => {
  assert.equal(countNights('', '2027-03-30'), 0);
  assert.equal(countNights('2027-03-30', '2027-03-30'), 0);
  assert.equal(countNights('2027-03-30', '2027-03-27'), 0);
});

test('compte la chambre par nuit et le petit déjeuner par personne et par nuit', () => {
  assert.deepEqual(quote('2027-05-01', '2027-05-04', 180, 3, 10), { nights: 3, room: 540, breakfast: 90, total: 630 });
  assert.equal(quote('2027-05-01', '2027-05-02', 130, 2, 0).total, 130);
});

test('utilise la date locale du visiteur, même juste après minuit', () => {
  assert.equal(today(new Date(2027, 0, 1, 0, 5)), '2027-01-01');
  assert.equal(today(new Date(2027, 6, 14, 23, 59)), '2027-07-14');
  assert.equal(addDays('2027-12-31', 1), '2028-01-01');
});

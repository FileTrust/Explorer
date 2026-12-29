// The registry profile records callback delivery. An undelivered W6 judgment
// can already close new business. Keep raw servicing data separate.
export function vkParticipation(profile, eligible, judgedUntil) {
  if (typeof eligible !== 'boolean' || typeof judgedUntil !== 'bigint') {
    throw new Error('Vaultkeeper participation unavailable');
  }
  const delivered = BigInt(profile.suspendedUntil ?? profile[6] ?? 0n);
  return {
    active: (profile.active ?? profile[3]) === true && eligible === true,
    suspendedUntil: judgedUntil > delivered ? judgedUntil : delivered,
  };
}

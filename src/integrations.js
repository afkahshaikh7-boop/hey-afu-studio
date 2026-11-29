export function integrationStatus(registry, reviews = {}) {
  return registry.integrations.map(entry => {
    const review = Object.hasOwn(reviews, entry.repository) ? reviews[entry.repository] : {};
    const ready = entry.enabled === true && entry.category === 'creative' && review.licenseApproved === true && review.securityApproved === true && review.runtimeTestPassed === true && review.freeAllowanceVerified === true;
    return {repository:entry.repository, category:entry.category, ready, status:ready?'ready':'disabled'};
  });
}
export function requireReady(registry,reviews,repository) {
  const entry=integrationStatus(registry,reviews).find(x=>x.repository===repository);
  if(!entry?.ready) throw new Error('Integration unavailable: review and runtime validation required');
  return entry;
}

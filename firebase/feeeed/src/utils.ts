export function deleteUndefines<T extends object>(obj: T): T {
  const newObj: any = { ...obj };
  Object.keys(newObj).forEach((key) => {
    if (newObj[key] === undefined) {
      delete newObj[key];
    }
  });
  return newObj;
}

// Share pages are public, so sync account details never belong in them.
export function publicSubscriptions(subscriptions: any): any[] {
  if (!Array.isArray(subscriptions)) return [];
  return subscriptions.map((sub) => {
    if (!sub?.data?.feed) return sub;
    const { hostedAccountId, hostedStreamId, ...feed } = sub.data.feed;
    return { ...sub, data: { ...sub.data, feed } };
  });
}

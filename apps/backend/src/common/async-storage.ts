import { AsyncLocalStorage } from 'async_hooks';

type TenantContext = {
  clientId?: string;
  userId?: string;
};

const storage = new AsyncLocalStorage<TenantContext>();

export const TenantContextStorage = {
  run(context: TenantContext, fn: () => any) {
    return storage.run(context, fn);
  },
  getClientId() {
    return storage.getStore()?.clientId;
  },
  getUserId() {
    return storage.getStore()?.userId;
  }
};

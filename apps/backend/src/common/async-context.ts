import { AsyncLocalStorage } from 'async_hooks';

type RequestContext = {
  clientId?: string;
  userId?: string;
};

const storage = new AsyncLocalStorage<RequestContext>();

export const AsyncContext = {
  run(context: RequestContext, callback: () => void) {
    storage.run(context, callback);
  },

  getClientId(): string | undefined {
    return storage.getStore()?.clientId;
  },

  getUserId(): string | undefined {
    return storage.getStore()?.userId;
  },
};

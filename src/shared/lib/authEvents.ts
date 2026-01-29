type Handler = () => void;

const handlers = new Set<Handler>();

export const onAuthFail = (handler: Handler) => {
  handlers.add(handler);
  return () => {
    handlers.delete(handler)
  };
};

export const emitAuthFail = () => {
  for (const h of handlers) h();
};

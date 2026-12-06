const RETURN_PATH_KEY = 'github-login:return-path';

export const getLoginReturnPath = (path: string | null, origin: string) => {
  if (!path?.startsWith('/') || path.startsWith('//')) return null;

  try {
    const url = new URL(path, origin);
    if (url.origin !== origin || url.pathname.startsWith('//')) return null;
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return null;
  }
};

export const saveLoginReturnPath = (returnTo: string | null) => {
  const path = getLoginReturnPath(returnTo, window.location.origin);
  try {
    if (path) window.sessionStorage.setItem(RETURN_PATH_KEY, path);
    else window.sessionStorage.removeItem(RETURN_PATH_KEY);
  } catch {
    // Вход доступен и при заблокированном хранилище.
  }
};

export const consumeLoginReturnPath = () => {
  try {
    const path = window.sessionStorage.getItem(RETURN_PATH_KEY);
    window.sessionStorage.removeItem(RETURN_PATH_KEY);
    return getLoginReturnPath(path, window.location.origin);
  } catch {
    return null;
  }
};

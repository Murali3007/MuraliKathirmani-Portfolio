import contact from './index.mjs';
import whitepaper from './consensus-mechanisms.pdf';

export default {
  fetch(request, env) {
    return contact.fetch(request, env, {whitepaper});
  },
};

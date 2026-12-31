import contact from './index.mjs';
import resume from './Murali-Kathirmani-Resume.pdf';
import whitepaper from './consensus-mechanisms.pdf';

export default {
  fetch(request, env) {
    return contact.fetch(request, env, {resume, whitepaper});
  },
};

// deepseek-ryancv — static assets worker
// All site files live in ./site and are served by the ASSETS binding.
export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  },
};

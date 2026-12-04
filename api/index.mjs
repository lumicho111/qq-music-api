import handleRequest from '../dist-esm/src/serverless/index.js';

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const path = url.searchParams.get('__path');
    if (path !== null) {
      url.pathname = '/' + path;
      url.searchParams.delete('__path');
    }

    return handleRequest(
      new Request(url, request),
      process.env
    );
  }
};

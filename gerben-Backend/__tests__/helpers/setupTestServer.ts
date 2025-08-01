import createServer from '../../src/createServer';

let appInstance: any;
let serverPromise: Promise<any> | null = null;

export async function setupTestServer() {
  if (!appInstance) {
    if (!serverPromise) {
      serverPromise = createServer().then((server) => {
        appInstance = server.getApp();
        return appInstance;
      });
    }
    await serverPromise;
  }

  return appInstance;
}

/**
 * Test-only type definitions for API client testing
 * These paths are NOT part of the production API
 */
export interface paths {
  '/test/resource-1': {
    get: {
      responses: {
        200: {
          content: {
            'application/json': { id: string };
          };
        };
      };
    };
  };
  '/test/resource-2': {
    get: {
      responses: {
        200: {
          content: {
            'application/json': { id: string };
          };
        };
      };
    };
  };
  '/test/resource-3': {
    get: {
      responses: {
        200: {
          content: {
            'application/json': { id: string };
          };
        };
      };
    };
  };
  '/test/secure': {
    get: {
      responses: {
        200: {
          content: {
            'application/json': unknown;
          };
        };
        401: {
          content: {
            'application/json': {
              statusCode: number;
              error: string;
              message: string;
            };
          };
        };
      };
    };
  };
  '/test/conflict': {
    get: {
      responses: {
        409: {
          content: {
            'application/json': {
              statusCode: number;
              error: string;
              message: string;
              currentVersion: number;
            };
          };
        };
      };
    };
  };
  '/test/workspace-check': {
    get: {
      responses: {
        200: {
          content: {
            'application/json': {
              workspaceId: string | null;
            };
          };
        };
      };
    };
  };
}

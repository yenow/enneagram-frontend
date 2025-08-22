import type {Response} from "~/types/response"

type FetchDataResponse = {
  data: Response<any>;
  headers: any;
};

const getBaseUrl = () => {
  const config = useRuntimeConfig();
  return config.public.apiUrl;
}

export function useRestApi() {

  const fetchData = async (path: string, options = {}): Promise<any> => {
    let headers: Record<string, string> = {};
    try {
      let response = await useFetch(`${ getBaseUrl() }${ path }`, {
        ...options,
        timeout: 60000,
        onResponse({response}) {
          for (const [key, value] of response.headers.entries()) {
            headers[key] = value;
          }
        },
      });

      return {
        ...response,
        headers,
      };
    } catch (error) {
      console.error('API fetch error:', error);
      throw error;
    }
  };

  const $fetchData = async (path: any, options = {}): Promise<FetchDataResponse> => {
    let headers: Record<string, string> = {};
    try {
      let data = await $fetch(`${ getBaseUrl() }${ path }`, {
        ...options,
        timeout: 60000,
        onResponse({response}) {
          for (const [key, value] of response.headers.entries()) {
            headers[key] = value;
          }
        }
      });
      return {
        data: data as Response<any>,
        headers,
      };
    } catch (error) {
      console.error('API fetch error:', error);
      throw error;
    }
  };

  return {
    fetchData,
    $fetchData,
  };
}
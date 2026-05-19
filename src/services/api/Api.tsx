// Import required modules from axios
import axios, {
    AxiosInstance,
    AxiosError,
    AxiosResponse,
} from "axios";

// Import environment config (API base URL)
import { AppEnvironment } from "../../constants";

// Custom logging utility for debugging network requests
import { loggerService } from "../../utils/commonUtil";

// To persist/retrieve token from local storage
import AsyncStorage from "@react-native-async-storage/async-storage";

// Constants for storage keys
import { STORAGE_KEYS } from "../../constants/enums";

// Optional: Interface for HTTP headers
interface HttpHeaders {
    Accept?: any;
    "Content-Type"?: any;
    Authorization?: string; // for bearer token
}

// Interface for file-specific headers (multipart)
interface FileHeaders {
    "Content-Type": any;
}

// Define supported HTTP methods
type Methods = "head" | "options" | "put" | "post" | "patch" | "delete" | "get";

// Core HTTP service class
class HttpService {
    // Base URL for all API requests (from env config)
    private apiBaseURL: string = AppEnvironment.ApiUrl;

    // Default headers for JSON requests
    private headers: HttpHeaders = {
        "Content-Type": "application/json",
    };

    // Default headers for file upload requests
    private fileHeaders: FileHeaders = {
        "Content-Type": "multipart/form-data",
    };

    // Method to refresh the token
    private async refreshToken(): Promise<string | null> {
        try {
            const refreshToken = await AsyncStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
            if (!refreshToken) {
                console.warn("No refresh token found");
                return null;
            }

            const response = await axios.post(
                this.apiBaseURL + "refresh-token",
                {},
                {
                    headers: {
                        refreshtoken: refreshToken,
                    },
                }
            );

            if (
                response.status === 200 &&
                response.data &&
                (response.data.accessToken || response.data.token)
            ) {
                return response.data.accessToken || response.data.token;
            } else {
                return null;
            }
        } catch (error) {
            console.error("Error refreshing token:", error);
            return null;
        }
    }

    // GET method wrapper
    async get<T>(url: string, queryParams?: any, customHeaders?: HttpHeaders): Promise<T> {
        const headers = { ...this.headers, ...(customHeaders || {}) };
        return await this.makeRequest<T>("get", url, null, { headers, params: queryParams });
    }

    // POST method wrapper
    async post<T>(
        url: string,
        data: any,
        queryParams?: any,
        customHeaders?: HttpHeaders,
        mediaType?: any
    ): Promise<T> {
        const headers = { ...this.headers, ...(customHeaders || {}) };
        const responseType = mediaType ? { responseType: "blob" } : {};
        return await this.makeRequest<T>("post", url, data, { headers, ...responseType, params: queryParams });
    }

    // PUT method wrapper
    async put<T>(url: string, data: any, customHeaders?: HttpHeaders): Promise<T> {
        const headers = { ...this.headers, ...(customHeaders || {}) };
        return await this.makeRequest<T>("put", url, data, { headers });
    }

    // PATCH method wrapper
    async patch<T>(url: string, data: any, customHeaders?: HttpHeaders): Promise<T> {
        const headers = { ...this.headers, ...(customHeaders || {}) };
        return await this.makeRequest<T>("patch", url, data, { headers });
    }

    // DELETE method wrapper
    async delete<T>(url: string, customHeaders?: HttpHeaders): Promise<T> {
        const headers = { ...this.headers, ...(customHeaders || {}) };
        return await this.makeRequest<T>("delete", url, null, { headers });
    }

    // HEAD method wrapper
    async head<T>(url: string, customHeaders?: HttpHeaders): Promise<T> {
        const headers = { ...this.headers, ...(customHeaders || {}) };
        return await this.makeRequest<T>("head", url, null, { headers });
    }

    // OPTIONS method wrapper
    async options<T>(url: string, customHeaders?: HttpHeaders): Promise<T> {
        const headers = { ...this.headers, ...(customHeaders || {}) };
        return await this.makeRequest<T>("options", url, null, { headers });
    }

    // File upload using POST and multipart headers
    async postFile<T>(url: string, data: any, customHeaders?: HttpHeaders): Promise<T> {
        const headers = { ...this.fileHeaders, ...(customHeaders || {}) };
        return await this.makeRequest<T>("post", url, data, { headers });
    }

    // Core method: handles all HTTP calls + bearer token injection
    private async makeRequest<T>(
        method: Methods,
        url: string,
        data: any = null,
        config: any = {}
    ): Promise<T> {
        try {
            // Get token from local storage
            let token = await AsyncStorage.getItem(STORAGE_KEYS.TOKEN);
            loggerService("success", "LocalStored token", token);

            // Merge Authorization header if token exists
            let headers = {
                ...(config.headers || {}),
                ...(token ? { Authorization: `Bearer ${token}` } : {}),
            };
            console.log('headers', headers);

            // Update config with merged headers
            config.headers = headers;

            // Log the request for debugging
            loggerService("default", "Network log", `${method.toUpperCase()} ${this.apiBaseURL + url}`);

            let response: AxiosResponse;

            try {
                response =
                    method === "get" ||
                        method === "delete" ||
                        method === "head" ||
                        method === "options"
                        ? await axios[method](this.apiBaseURL + url, config)
                        : await axios[method](this.apiBaseURL + url, data, config);
            } catch (axiosError: any) {
                loggerService('default', 'Axios Error From', axiosError, axiosError.response);
                if (axiosError.response) {
                    const status = axiosError.response.status;
                    const responseData = axiosError.response.data;

                    // Handle 401 Unauthorized or 403 Forbidden - token might be expired or invalid
                    if (status === 401 || (status === 403 && typeof responseData === "string" && responseData === "Forbidden")
                    ) {
                        loggerService("error", axiosError.name, "Token expired or forbidden, trying to refresh");

                        const newToken = await this.refreshToken();

                        if (newToken) {
                            await AsyncStorage.setItem(STORAGE_KEYS.TOKEN, newToken);

                            headers = {
                                ...(config.headers || {}),
                                Authorization: `Bearer ${newToken}`,
                            };
                            config.headers = headers;

                            loggerService("info", "info", "New token acquired, retrying original request");

                            // Retry original request with new token
                            response =
                                method === "get" ||
                                    method === "delete" ||
                                    method === "put" ||
                                    method === "head" ||
                                    method === "options"
                                    ? await axios[method](this.apiBaseURL + url, config)
                                    : await axios[method](this.apiBaseURL + url, data, config);

                            return response.data;
                        } else {
                            // Token refresh failed - treat as logout or send meaningful error
                            throw new Error("Session expired. Please login again.");
                        }
                    }

                    // <-- NEW 403 WITH errorMessage HANDLING -->
                    if (
                        status === 403 &&
                        responseData &&
                        typeof responseData === "object" &&
                        responseData.errorMessage
                    ) {
                        // Throw the backend's errorMessage string as an Error
                        throw new Error(responseData.errorMessage);
                    }

                    // Handle login or other API errors with error messages from backend
                    if (status === 401 && responseData && !responseData.success) {
                        // Example: your login failed response contains success:false and errorMessage
                        const errorMsg = responseData.errorMessage || "Unauthorized access";
                        throw new Error(errorMsg);
                    }
                    // For other 4xx errors, throw backend message or entire response data
                    if (status >= 400 && status < 500) {
                        throw responseData;
                    }

                    // For 5xx server errors
                    if (status >= 500) {
                        throw {
                            message: "Server error. Please try again later.",
                            status,
                        };
                    }
                }

                // Network or unknown error
                throw axiosError;
            }

            // Return only the response body
            return response.data;
        } catch (error) {
            // Forward to error handler
            throw this.handleAxiosError(error as AxiosError);
        }
    }

    // Centralized error handler
    private handleAxiosError(error: AxiosError | any): any {
        if (error.response) {
            // Client-side error (4xx)
            if (error.response.status >= 400 && error.response.status < 500) {
                throw error.response.data;
            } else {
                // Server-side error (5xx)
                const message = {
                    title: "Server Error",
                    content: "Please try again later",
                };
                error.response.data = { message };
                throw error.response.data;
            }
        } else if (error.message) {
            // For thrown Errors with messages (e.g. session expired or custom)
            throw { message: error.message };
        } else {
            // Network error or unknown error
            throw error;
        }
    }
}

// Export a singleton instance of HttpService
export const httpService = new HttpService();

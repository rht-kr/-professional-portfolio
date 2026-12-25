const configuredApiUrl = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, "") || "";

export const apiRequest = async (path, options = {}) => {
    if (!import.meta.env.DEV && !configuredApiUrl) {
        throw new Error("The backend URL is not configured for this deployment. Set VITE_API_URL to the backend address and redeploy the frontend.");
    }

    let response;
    try {
        response = await fetch(`${import.meta.env.DEV ? "" : configuredApiUrl}${path}`, {
            ...options,
            headers: {
                "Content-Type": "application/json",
                ...options.headers,
            },
        });
    } catch (error) {
        if (error instanceof TypeError) {
            throw new TypeError("Could not reach the portfolio API. Start the backend locally or check that the deployed API is online.");
        }
        throw error;
    }

    const responseText = await response.text();
    let data = {};
    if (responseText) {
        try {
            data = JSON.parse(responseText);
        } catch {
            if (response.ok) {
                throw new Error(`The API returned an unreadable response for ${path}.`);
            }
        }
    }

    if (!response.ok) {
        const serverMessage = typeof data.message === "string" ? data.message.trim() : "";
        const error = new Error(serverMessage || `The API returned HTTP ${response.status} ${response.statusText} for ${path}.`);
        error.status = response.status;
        error.retryAfter = response.headers.get("retry-after");
        throw error;
    }

    return data;
};

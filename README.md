http://127.0.0.1:8000/api/support/investigate/subscription/

    getSubscriptionDetails(userId: string, unitId: string): Observable<any> {
        const body = {
            user_id: userId,
            unit_id: unitId
        };

        // Sending body as the second argument in http.post
        return this.http.post<any>(this.apiUrl, body);
    }
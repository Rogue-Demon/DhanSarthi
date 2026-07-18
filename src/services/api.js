import axios from 'axios';

// Central client configuration only; endpoint and interceptor logic is intentionally deferred.
export const api = axios.create();

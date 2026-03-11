import admin from "firebase-admin";

interface FirebaseSignInResponse {
    idToken: string;
    refreshToken: string;
    expiresIn: string;
    localId: string;
    email: string;
    registered: boolean;
}

interface FirebaseErrorResponse {
    error?: {
        message?: string;
    };
}

const FIREBASE_SIGN_IN_URL = "https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword";

if (!admin.apps.length) {
    admin.initializeApp({
        credential: admin.credential.applicationDefault(),
    });
}

export const auth = admin.auth();

export const signInWithEmailAndPassword = async (
    email: string,
    password: string
): Promise<FirebaseSignInResponse> => {
    const apiKey = process.env.FIREBASE_WEB_API_KEY;

    if (!apiKey) {
        throw new Error("FIREBASE_WEB_API_KEY is not configured");
    }

    const response = await fetch(`${FIREBASE_SIGN_IN_URL}?key=${apiKey}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            email,
            password,
            returnSecureToken: true,
        }),
    });

    const payload = (await response.json()) as FirebaseSignInResponse | FirebaseErrorResponse;

    if (!response.ok) {
        const errorMessage =
            "error" in payload ? payload.error?.message : undefined;
        throw new Error(errorMessage || "Unable to sign in with Firebase");
    }

    return payload as FirebaseSignInResponse;
};

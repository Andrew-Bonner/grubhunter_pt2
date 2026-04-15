import { GraphQLError } from "graphql/error";
import { JWT } from "next-auth/jwt";

export interface paramInterface {
  user_id: string;
  location_id: string;
}

export interface contextInterface {
  token?: JWT;
}

export const authGuard = (
  params: paramInterface,
  context: contextInterface
): boolean | Error => {
  if (!context) {
    return new GraphQLError("User not authenticated", {
      extensions: {
        code: "UNAUTHENTICATED",
        http: { status: 500 },
      },
    });
  }

  if (!context.token) {
    return new GraphQLError("User not authenticated", {
      extensions: {
        code: "UNAUTHENTICATED",
        http: { status: 500 },
      },
    });
  }

  const token = context.token;

  if (!token.fdlst_private_userId) {
    return new GraphQLError("User not authenticated", {
      extensions: {
        code: "UNAUTHENTICATED",
        http: { status: 500 },
      },
    });
  }

  if (token.fdlst_private_userId !== params.user_id) {
    return new GraphQLError("User not authorized", {
      extensions: {
        code: "UNAUTHORIZED",
        http: { status: 500 },
      },
    });
  }

  return true;
};
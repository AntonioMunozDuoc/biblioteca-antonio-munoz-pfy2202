import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";

// Cliente GraphQL: las consultas van a /graphql, que MSW intercepta.
export const crearCliente = () => new ApolloClient({ link: new HttpLink({ uri: "/graphql" }), cache: new InMemoryCache() });

import Ajv, { type Schema } from 'ajv';

// Port of phase4-api/schemas.py
//
// Python used the `jsonschema` package, whose validate() throws on a bad
// payload. The Node equivalent is `ajv`, which *returns a boolean* instead.
// validateSchema() below restores the throw-on-failure behaviour so the tests
// read the same way the Python ones did - and so the deliberate-failure test in
// schema.spec.ts still has something to catch.

const ajv = new Ajv({ allErrors: true });

export class SchemaValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'SchemaValidationError';
  }
}

/** Validates `data` against `schema`, throwing SchemaValidationError on a mismatch. */
export function validateSchema(data: unknown, schema: Schema): void {
  const validate = ajv.compile(schema);
  if (!validate(data)) {
    const details = (validate.errors ?? [])
      .map((e) => `${e.instancePath || '(root)'} ${e.message}`)
      .join('; ');
    throw new SchemaValidationError(`Schema validation failed: ${details}`);
  }
}

// --- Define schemas ---

export const POST_SCHEMA: Schema = {
  type: 'object',
  required: ['id', 'userId', 'title', 'body'],
  properties: {
    id: { type: 'integer' },
    userId: { type: 'integer' },
    title: { type: 'string' },
    body: { type: 'string' },
  },
};

export const COMMENT_SCHEMA: Schema = {
  type: 'object',
  required: ['id', 'postId', 'name', 'email', 'body'],
  properties: {
    id: { type: 'integer' },
    postId: { type: 'integer' },
    name: { type: 'string' },
    email: { type: 'string' },
    body: { type: 'string' },
  },
};

export const USER_SCHEMA: Schema = {
  type: 'object',
  required: ['id', 'name', 'username', 'email'],
  properties: {
    id: { type: 'integer' },
    name: { type: 'string' },
    username: { type: 'string' },
    email: { type: 'string' },
  },
};

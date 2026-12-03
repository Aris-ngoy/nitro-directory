import Ajv, { type AnySchema } from 'ajv';

const catalogPath = `${import.meta.dir}/../nitroui-libraries.json5`;
const schemaPath = `${import.meta.dir}/../nitroui-libraries.schema.json`;

const catalog = Bun.JSON5.parse(await Bun.file(catalogPath).text());
const schema = JSON.parse(await Bun.file(schemaPath).text()) as AnySchema;
const validate = new Ajv({ allErrors: true }).compile(schema);

if (!validate(catalog)) {
  const errors = validate.errors?.map(error => `  ${error.instancePath || '/'} ${error.message}`).join('\n');
  throw new Error(`Catalog validation failed:\n${errors}`);
}

console.log('nitroui-libraries.json5 matches nitroui-libraries.schema.json.');

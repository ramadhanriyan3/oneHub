import {
    PipeTransform,
    // ArgumentMetadata,
    BadRequestException,
} from '@nestjs/common';
import { ZodType, treeifyError } from 'zod';

export class ZodValidationPipe implements PipeTransform {
    constructor(private schema: ZodType) {}

    transform(
        value: unknown,
        // , metadata: ArgumentMetadata
    ) {
        const parsedSchema = this.schema.safeParse(value);
        if (!parsedSchema.success) {
            throw new BadRequestException(treeifyError(parsedSchema.error));
        }

        return parsedSchema.data;
    }
}

import joi from "joi"
import type { BusinessObject } from "../typedefs"

export function validateBusinessObject(bo: BusinessObject): boolean {
    const urlRegex = /^(https?:\/\/)?((([a-z\d]([a-z\d-]*[a-z\d])*)\.)+[a-z]{2,}|((\d{1,3}\.){3}\d{1,3}))(:\d+)?(\/[-a-z\d%_.~+]*)*(\?[;&a-z\d%_.~+=-]*)?(#[-a-z\d_]*)?$/i

    const positiveNumber = joi.number().integer().min(1)

    const schema = joi.object({
        recipientList: joi.alternatives().try(
            joi.object({
                emcId: joi.array().items(positiveNumber.required()).required(),
                phoneCcsUid: joi.array().items(joi.string()),
                customerId: joi.array().items(positiveNumber),
            }),
            joi.object({
                emcId: joi.array().items(positiveNumber),
                phoneCcsUid: joi.array().items(joi.string().required()).required(),
                customerId: joi.array().items(positiveNumber),
            }),
            joi.object({
                emcId: joi.array().items(positiveNumber),
                phoneCcsUid: joi.array().items(joi.string()),
                customerId: joi.array().items(positiveNumber.required()).required(),
            }),
        ).required(),

        linkPattern: joi.alternatives().try(
            joi.string().pattern(urlRegex).required(),
            joi.string().pattern(/^\/.*/i).required(),
        ),

        linkTitle: joi.string().pattern(/^[a-zA-Z0-9-_ ]*$/).min(5).required().messages({
            'string.pattern.base': 'linkTitle will accept only alphanumeric and space with minimum of 5 characters',
        }),

        reference: joi.number().integer().required().min(1),

        referenceType: joi.string().pattern(/^[a-zA-Z0-9]*$/).min(5).required().messages({
            'string.pattern.base': 'referenceType must be alphanumeric with min length 5',
        }),

        topicType: joi.string().optional().allow('').pattern(/^[a-zA-Z]*$/).messages({
            'string.pattern.base': 'topicType must contain only letters',
        }),
    })

    const result = schema.validate(bo)

    if (result.error) {
        console.log('Validation Error:', result.error.details[0].message)
        return false
    }

    return true
}

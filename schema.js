const Joi = require('joi');

module.exports.listingSchema = Joi.object({
  listing: Joi.object({
    title: Joi.string().required().messages({
      'any.required': '"listing.title" is required'
    }),
    description: Joi.string().required().messages({
      'any.required': '"listing.description" is required'
    }),
    price: Joi.number().required().min(0).messages({
      'any.required': '"listing.price" is required',
      'number.base': '"listing.price" must be a number',
      'number.min': '"listing.price" must be greater than or equal to 0'
    }),
    location: Joi.string().required().messages({
      'any.required': '"listing.location" is required'
    }),
    country: Joi.string().required().messages({
      'any.required': '"listing.country" is required'
    }),
    category: Joi.string().valid(
      'Trending','Rooms','Iconic Cities','Mountains','Castles',
      'Amazing Pools','Camping','Farms','Arctic'
    ).allow('', null).optional(),
    url: Joi.string().allow('', null),
    filename: Joi.string().allow('', null),
    // image: Joi.object({
    //   url: Joi.string().allow('', null),
    //   filename: Joi.string().allow('', null)
    // }).optional()
  }).required().messages({
    'any.required': '"listing" is required'
  })
});

module.exports.reviewSchema = Joi.object({
  review: Joi.object({
    comment: Joi.string().required().messages({'any.required': '"review.comment" is required' }),
    rating: Joi.number().required().min(1).max(5).messages({
      'any.required': '"review.rating" is required','number.base': '"review.rating" must be a number','number.min': '"review.rating" must be greater than or equal to 1','number.max': '"review.rating" must be less than or equal to 5'
    })
  }).required().messages({'any.required': '"review" is required' })
});

// module.exports.reviewSchema = Joi.object({
//   review: Joi.object({
//     comment: Joi.string().required(),
//     rating: Joi.number().required().min(1).max(5)
//   }).required()
// });
import Joi from 'joi';

export const userSchema = Joi.object({
  name: Joi.string().max(100).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required()
});

export const contactSchema = Joi.object({
  userId: Joi.number().integer().required(),
  name: Joi.string().max(100).required(),
  email: Joi.string().email().required(),
  phone: Joi.string().max(15)
});

export const leadSchema = Joi.object({
  userId: Joi.number().integer().required(),
  contactId: Joi.number().integer().required(),
  status: Joi.string().max(50).required()
});

export const taskSchema = Joi.object({
  userId: Joi.number().integer().required(),
  title: Joi.string().max(100).required(),
  dueDate: Joi.date().required(),
  status: Joi.string().max(50).required()
});
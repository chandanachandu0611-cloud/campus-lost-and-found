import mongoose from 'mongoose';

export const ITEM_TYPES = ['Lost', 'Found'];
export const ITEM_CATEGORIES = [
  'Electronics',
  'ID & Cards',
  'Books & Notes',
  'Accessories',
  'Other',
];
export const ITEM_STATUSES = ['Open', 'Claimed'];

const itemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
    },
    type: {
      type: String,
      enum: {
        values: ITEM_TYPES,
        message: 'Type must be either Lost or Found',
      },
      required: [true, 'Type is required'],
    },
    category: {
      type: String,
      enum: {
        values: ITEM_CATEGORIES,
        message: 'Invalid category',
      },
      default: 'Other',
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
    },
    contactInfo: {
      type: String,
      required: [true, 'Contact information is required'],
      trim: true,
    },
    status: {
      type: String,
      enum: {
        values: ITEM_STATUSES,
        message: 'Status must be either Open or Claimed',
      },
      default: 'Open',
    },
    image: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

const Item = mongoose.model('Item', itemSchema);

export default Item;

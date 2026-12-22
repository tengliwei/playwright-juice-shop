import { z } from 'zod';

/**
 * 一筆地址的格式：欄位名稱與型別都要對，出現沒列出的欄位也算錯
 */
export const addressSchema = z.strictObject({
  id: z.int(),
  UserId: z.int(),
  mobileNum: z.int(),
  fullName: z.string(),
  zipCode: z.string(),
  streetAddress: z.string(),
  city: z.string(),
  state: z.string(),
  country: z.string(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
});

/**
 * 查單筆地址 API 的整包回應：{ status: 'success', data: 一筆地址 }
 */
export const addressResponseSchema = z.strictObject({
  status: z.literal('success'),
  data: addressSchema,
});

/**
 * 查地址清單 API 的整包回應：{ status: 'success', data: 地址陣列 }
 */
export const addressListResponseSchema = z.strictObject({
  status: z.literal('success'),
  data: z.array(addressSchema),
});

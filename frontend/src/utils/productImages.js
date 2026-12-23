// src/utils/productImages.js

import iphone17Pro from '../assets/images/dashboard/products/iphone-17-pro.png';
import iphone17ProBack from '../assets/images/dashboard/products/iphone-17-pro-back.png';
import iphone17ProSide from '../assets/images/dashboard/products/iphone-17-pro-side.png';

import iphone17 from '../assets/images/dashboard/products/iphone-17.png';
import iphone17New from '../assets/images/dashboard/products/iphone-17-new.png';

import iphoneAirNew from '../assets/images/dashboard/products/iphone-air-new.png';
import macbookAirM3 from '../assets/images/dashboard/products/macbook-air-m3.png';

import ipadPro from '../assets/images/dashboard/products/ipad-pro.png';

import appleWatchSeries10 from '../assets/images/dashboard/products/apple-watch-series-10.png';

import airpodsPro2 from '../assets/images/dashboard/products/airpods-pro-2.png';

import airpodsMax from '../assets/images/dashboard/products/airpods-max.png';

import macbookAirM3New from '../assets/images/dashboard/products/macbook-air-m3-new.png';

import macbookPro16New from '../assets/images/dashboard/products/macbook-pro-16-new.png';

import imac24New from '../assets/images/dashboard/products/imac-24-new.png';

import appleWatchUltra2New from '../assets/images/dashboard/products/apple-watch-ultra-2-new.png';

import applePencilProNew from '../assets/images/dashboard/products/applepencil.webp';

import ipadProM4New from '../assets/images/dashboard/products/ipad-pro-m4-new.png';

import appleVisionPro from '../assets/images/dashboard/products/apple-vision-pro.png';
// ======================================================
// LOCAL PRODUCT IMAGES
// ======================================================

export const productImages = {

  // iPhone
  'iphone-17-pro': iphone17Pro,
  'iphone-17-pro-max': iphone17Pro,
  'iphone-17': iphone17New,
  'iphone-air': iphoneAirNew,

  // Mac
  'macbook-air-m3': macbookAirM3New,
  'macbook-pro-16': macbookPro16New,
  'imac-24': imac24New,

  // iPad
  'ipad-pro-m4': ipadProM4New,
  'ipad-pro': ipadPro,
  'ipad-air-m2': ipadPro,

  // Apple Watch
  'apple-watch-ultra-2': appleWatchUltra2New,
  'apple-watch-series-10': appleWatchSeries10,

  // AirPods
  'airpods-pro-2': airpodsPro2,
  'airpods-4': airpodsPro2,
  'airpods-max': airpodsMax,

  // Accessories
  'magsafe-duo-charger': airpodsPro2,
  'apple-pencil-pro': applePencilProNew,
  'apple-vision-pro': appleVisionPro,
};


// ======================================================
// NORMALIZE TEXT
// ======================================================

const normalize = (value) => {
  return String(value || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
};


// ======================================================
// GET MAIN PRODUCT IMAGE
// ======================================================

export const getProductImage = (product) => {

  if (!product) {
    return '';
  }

  // ------------------------------------------
  // 1. Try exact product ID
  // ------------------------------------------

  const productId = normalize(product.id);

  if (productImages[productId]) {
    return productImages[productId];
  }


  // ------------------------------------------
  // 2. Try product name
  // ------------------------------------------

  const productName = normalize(product.name);


  // iPhone 17 Pro
  if (
    productName.includes('iphone-17-pro') &&
    !productName.includes('max')
  ) {
    return iphone17Pro;
  }


  // iPhone 17 Pro Max
  if (
    productName.includes('iphone-17-pro-max') ||
    productName.includes('iphone-17-pro-max')
  ) {
    return iphone17Pro;
  }


  // iPhone 17
  if (
    productName === 'iphone-17' ||
    productName.includes('iphone-17')
  ) {
    return iphone17;
  }


  // MacBook Air
  if (
    productName.includes('macbook-air')
  ) {
    return macbookAirM3;
  }


  // MacBook Pro
  if (
    productName.includes('macbook-pro')
  ) {
    return macbookAirM3;
  }


  // iPad
  if (
    productName.includes('ipad-pro') ||
    productName.includes('ipad-air')
  ) {
    return ipadPro;
  }


  // Apple Watch
  if (
    productName.includes('apple-watch') ||
    productName.includes('watch')
  ) {
    return appleWatchSeries10;
  }


  // AirPods Max
  if (
    productName.includes('airpods-max')
  ) {
    return airpodsMax;
  }


  // AirPods Pro
  if (
    productName.includes('airpods-pro')
  ) {
    return airpodsPro2;
  }


  // AirPods 4
  if (
    productName.includes('airpods-4') ||
    productName.includes('airpods-4th')
  ) {
    return airpodsPro2;
  }


  // ------------------------------------------
  // 3. Backend fallback
  // ------------------------------------------

  if (
    product.image &&
    typeof product.image === 'string' &&
    !product.image.startsWith('[')
  ) {
    return product.image;
  }


  return '';
};


// ======================================================
// GET PRODUCT GALLERY IMAGES
// ======================================================

export const getProductImages = (product) => {

  if (!product) {
    return [];
  }


  // iPhone 17 Pro has 3 local images
  const productName = normalize(product.name);
  const productId = normalize(product.id);


  if (
    productId === 'iphone-17-pro' ||
    productName.includes('iphone-17-pro')
  ) {
    return [
      iphone17Pro,
      iphone17ProBack,
      iphone17ProSide,
    ];
  }


  // Other products
  const mainImage = getProductImage(product);

  if (mainImage) {
    return [mainImage];
  }


  // Backend gallery fallback
  if (
    Array.isArray(product.images) &&
    product.images.length > 0
  ) {
    return product.images;
  }


  return [];
};
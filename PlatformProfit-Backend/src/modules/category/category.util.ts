/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import mainCategories from "@/data/categories.json";
import Category from "./category.model";
import slugify from "slugify";
import CategoryService from "./category.service";

const seedDefaultCategory = async () => {
  for (const mainCategory of mainCategories) {

    if (!mainCategory.name) continue;

    const slug = slugify(mainCategory.name, {
      lower: true,
      strict: true,
      locale: "en",
      trim: true,
    });

    // check category already exist
    const dbCategory = await CategoryService.findBySlug(slug);

    if (dbCategory) return;

    console.log("SEEDING DEFAULT Categories");

    const subCategories: any[] = [];

    for (const subCategory of mainCategory.subs) {
      subCategories.push({
        name: subCategory,
        slug: slugify(subCategory, {
          lower: true,
          strict: true,
          locale: "en",
          trim: true,
        }),
        amazonUrl: "https://www.amazon.com/s?k=".concat(subCategory.replace(/\s+/g, '+')),
        alibabaUrl: "https://www.alibaba.com/trade/search?SearchText=".concat(subCategory.replace(/\s+/g, '+')),
        ebayUrl: "https://www.ebay.com/sch/i.html?_nkw=".concat(subCategory.replace(/\s+/g, '+')),
      });
    }

    // create category
    const category = new Category();
    category.name = mainCategory.name;
    category.slug = slug;
    category.subCategories = subCategories;

    await CategoryService.save(category);
  }
};

export default {
  seedDefaultCategory,
};

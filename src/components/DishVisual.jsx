// Dish photos: 14 from the team's folder 04-WEBSITE-MATERIALS/food (2026-12-13);
// thịt kho trứng is still Wikimedia Commons, credited in the footer; canh măng was replaced by the team's own photo (2026-12-16).
// Sources: docs/design/ASSET_MANIFEST.md.
import caKhoTieu from '../assets/food/ca-kho-tieu.jpg';
import canhChua from '../assets/food/canh-chua.jpg';
import caiThiaXaoNam from '../assets/food/cai-thia-xao-nam.jpg';
import dauHuSotCa from '../assets/food/dau-hu-sot-ca.jpg';
import rauRungXao from '../assets/food/rau-rung-xao-toi.jpg';
import dauHuKho from '../assets/food/dau-hu-kho.jpg';
import canhRongBien from '../assets/food/canh-rong-bien.jpg';
import gaKho from '../assets/food/ga-kho.jpg';
import canhBiDao from '../assets/food/canh-bi-dao.jpg';
import chaTrungHap from '../assets/food/cha-trung-hap.jpg';
import thitKhoTrung from '../assets/food/thit-kho-trung.jpg';
import suonXao from '../assets/food/suon-xao-chua-ngot.jpg';
import khoQuet from '../assets/food/kho-quet.jpg';
import caKhoTo from '../assets/food/ca-kho-to.jpg';
import tomRimThit from '../assets/food/tom-rim-thit.jpg';
import canhMang from '../assets/food/canh-mang.jpg';
import s from '../styles/Cards.module.css';

export const DISH_PHOTOS = {
  'ca-kho': { src: caKhoTieu },
  'canh-chua': { src: canhChua },
  'cai-thia-nam': { src: caiThiaXaoNam },
  'dau-hu': { src: dauHuSotCa },
  'rau-xao': { src: rauRungXao },
  'nam-kho-tieu': { src: dauHuKho },
  'canh-rong-bien': { src: canhRongBien },
  'ga-rim': { src: gaKho },
  'canh-bi': { src: canhBiDao },
  'cha-trung-hap': { src: chaTrungHap },
  'thit-kho-trung': { src: thitKhoTrung, credit: 'HungryHuy, CC BY 2.0' },
  'suon-ram-man': { src: suonXao },
  'rau-luoc-kho-quet': { src: khoQuet },
  'ca-loc-kho-to-hue': { src: caKhoTo },
  'tom-rim-thit': { src: tomRimThit },
  'canh-rau-tap-tang': { src: canhMang },
};

/** A dish served round, like a plate seen from above. Decorative; the card names the dish. */
export function DishVisual({ product, size = 'md' }) {
  // A seller-uploaded photo (data URL) wins over the built-in one.
  const src = product.photo || DISH_PHOTOS[product.photoId ?? product.id]?.src;
  return (
    <span className={`${s.visual} ${s[size] ?? ''}`} aria-hidden="true">
      {src && <img src={src} alt="" loading="lazy" decoding="async" />}
    </span>
  );
}

/** Large dish on a turmeric blob. Photo credits live in the footer. */
export function DishStage({ product, caption }) {
  return (
    <figure className={s.stage}>
      <span className={s.stageBlob} aria-hidden="true" />
      <DishVisual product={product} size="lg" />
      {caption && <figcaption className={s.stageCaption}>{caption}</figcaption>}
    </figure>
  );
}

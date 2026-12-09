// Open-licence photos of the dish type (not of the fictional kitchens), from Wikimedia Commons.
// Credits: docs/design/ASSET_MANIFEST.md and the footer.
import caKhoTieu from '../assets/food/ca-kho-tieu.jpg';
import canhChua from '../assets/food/canh-chua.jpg';
import caiThiaXaoNam from '../assets/food/cai-thia-xao-nam.jpg';
import dauHuSotCa from '../assets/food/dau-hu-sot-ca.jpg';
import rauMuongXao from '../assets/food/rau-muong-xao-toi.jpg';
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
  'ca-kho-demo': { src: caKhoTieu, credit: 'Phương Huy, phạm vi công cộng' },
  'canh-chua-demo': { src: canhChua, credit: 'Phương Huy, phạm vi công cộng' },
  'cai-thia-nam-demo': { src: caiThiaXaoNam, credit: 'Phương Huy, phạm vi công cộng' },
  'dau-hu-demo': { src: dauHuSotCa, credit: 'Phương Huy, CC BY-SA 4.0' },
  'rau-xao-demo': { src: rauMuongXao, credit: 'Andy Wright, CC BY 2.0' },
  'nam-kho-tieu-demo': { src: dauHuKho, credit: 'Phương Huy, CC0' },
  'canh-rong-bien-demo': { src: canhRongBien, credit: 'Phương Huy, CC BY-SA 4.0' },
  'ga-rim-demo': { src: gaKho, credit: 'Phương Huy, CC BY-SA 4.0' },
  'canh-bi-demo': { src: canhBiDao, credit: 'Phương Huy, CC BY-SA 4.0' },
  'cha-trung-hap-demo': { src: chaTrungHap, credit: 'Phương Huy, CC0' },
  'thit-kho-trung-demo': { src: thitKhoTrung, credit: 'HungryHuy, CC BY 2.0' },
  'suon-ram-man-demo': { src: suonXao, credit: 'Blemo25, CC BY-SA 4.0' },
  'rau-luoc-kho-quet-demo': { src: khoQuet, credit: 'Phương Huy, phạm vi công cộng' },
  'ca-loc-kho-to-hue-demo': { src: caKhoTo, credit: 'Charles Haynes, CC BY-SA 2.0' },
  'tom-rim-thit-demo': { src: tomRimThit, credit: 'Phương Huy, CC0' },
  'canh-rau-tap-tang-demo': { src: canhMang, credit: 'Viethavvh, CC BY-SA 4.0' },
};

/** A dish served round, like a plate seen from above. Decorative; the card names the dish. */
export function DishVisual({ product, size = 'md' }) {
  const photo = DISH_PHOTOS[product.photoId ?? product.id];
  return (
    <span className={`${s.visual} ${s[size] ?? ''}`} aria-hidden="true">
      {photo && <img src={photo.src} alt="" loading="lazy" decoding="async" />}
    </span>
  );
}

/** Large dish on a turmeric blob, with its photo credit. */
export function DishStage({ product, caption }) {
  const photo = DISH_PHOTOS[product.photoId ?? product.id];
  return (
    <figure className={s.stage}>
      <span className={s.stageBlob} aria-hidden="true" />
      <DishVisual product={product} size="lg" />
      <figcaption className={s.stageCaption}>
        {caption ?? (photo ? `Ảnh: ${photo.credit}, Wikimedia Commons` : 'Chưa có ảnh món')}
      </figcaption>
    </figure>
  );
}

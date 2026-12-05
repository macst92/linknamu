import { links as rawLinks, profile } from "@/config/site";
import { validateLinks } from "./links";

// 모듈을 불러올 때 한 번 검사해서, 잘못된 설정은 빌드·시작 단계에서 바로 드러나게 한다.
export const links = validateLinks(rawLinks);
export { profile };

import {
  ArrowRight01Icon,
  ArrowUpRight01Icon,
  CashierIcon as CashierIconSource,
  ChartLineData01Icon,
  Cancel01Icon,
  Cursor02Icon,
  Invoice01Icon,
  Linkedin01Icon,
  Menu01Icon,
  Notification01Icon,
  NewTwitterIcon,
  Package01Icon,
  PlusSignIcon,
  Refresh01Icon,
  Robot01Icon,
  RunningShoesIcon,
  Rocket01Icon,
  Search01Icon,
  ShoppingCart01Icon,
  Tick02Icon,
  TranslateIcon as TranslateIconSource,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon, type HugeiconsIconProps, type IconSvgElement } from "@hugeicons/react";

type IconProps = Omit<HugeiconsIconProps, "icon">;

function createIcon(source: IconSvgElement) {
  return function Icon(props: IconProps) {
    return <HugeiconsIcon icon={source} aria-hidden="true" focusable="false" {...props} />;
  };
}

export const TeamIcon = createIcon(UserGroupIcon);
export const RefreshIcon = createIcon(Refresh01Icon);
export const RobotIcon = createIcon(Robot01Icon);
export const RocketIcon = createIcon(Rocket01Icon);
export const ArrowRightIcon = createIcon(ArrowRight01Icon);
export const ArrowUpRightIcon = createIcon(ArrowUpRight01Icon);
export const BellIcon = createIcon(Notification01Icon);
export const CursorIcon = createIcon(Cursor02Icon);
export const SearchIcon = createIcon(Search01Icon);
export const ShoeIcon = createIcon(RunningShoesIcon);
export const PlusIcon = createIcon(PlusSignIcon);
export const CheckIcon = createIcon(Tick02Icon);
export const LinkedInIcon = createIcon(Linkedin01Icon);
export const XIcon = createIcon(NewTwitterIcon);
export const StockIcon = createIcon(Package01Icon);
export const OrdersIcon = createIcon(ShoppingCart01Icon);
export const CashierIcon = createIcon(CashierIconSource);
export const InvoiceIcon = createIcon(Invoice01Icon);
export const MenuIcon = createIcon(Menu01Icon);
export const CloseIcon = createIcon(Cancel01Icon);
export const LanguageIcon = createIcon(TranslateIconSource);
export const ChartIcon = createIcon(ChartLineData01Icon);

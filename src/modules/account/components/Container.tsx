import { CreditCard } from "@styled-icons/bootstrap";
import { AngleDoubleUp } from "@styled-icons/fa-solid";
import { PeopleCommunity } from "@styled-icons/fluentui-system-regular";
import { AccountCircle, Security } from "@styled-icons/material-outlined";
import Link from "next/link";
import { useRouter } from "next/router";

const SidebarAccount = () => {
  const router = useRouter();

  return (
    <div className="col-start-1 pt-6">
      <div className="mb-4 space-y-2">
        <Link href={`/account`} passHref>
          <a
            className={`flex pl-4 py-1 rounded-l-lg items-center gap-2 text-lg ${
              router.pathname === `/account`
                ? `text-white bg-[#4b5563]`
                : `text-gray-400`
            }`}
          >
            <AccountCircle size={20} />
            <span>Account</span>
          </a>
        </Link>
        <Link href={`/account/security`} passHref>
          <a
            className={`flex pl-4 py-1 rounded-l-lg items-center gap-2 text-lg ${
              router.pathname === `/account/security`
                ? `text-white bg-[#4b5563]`
                : `text-gray-400`
            }`}
          >
            <Security size={20} />
            <span>Security</span>
          </a>
        </Link>
        <Link href={`/account/billing`} passHref>
          <a
            className={`flex pl-4 py-1 rounded-l-lg items-center gap-2 text-lg ${
              router.pathname === `/account/billing`
                ? `text-white bg-[#4b5563]`
                : `text-gray-400`
            }`}
          >
            <CreditCard size={20} />
            <span>Billing</span>
          </a>
        </Link>
      </div>
      <div />
      <div className="mb-4 space-y-2">
        <Link href={router.pathname} passHref>
          <a
            className={`flex pl-4 py-1 cursor-default rounded-l-lg items-center gap-2 text-lg ${
              router.pathname === `/account/upgrade`
                ? `text-white bg-[#4b5563]`
                : `text-gray-400`
            }`}
          >
            <AngleDoubleUp size={20} />
            <span>Upgrade</span>
          </a>
        </Link>
        <Link href={router.pathname} passHref>
          <a
            className={`flex pl-4 cursor-default py-1 rounded-l-lg items-center gap-2 text-lg ${
              router.pathname === `/account/referrals`
                ? `text-white bg-[#4b5563]`
                : `text-gray-400`
            }`}
          >
            <PeopleCommunity size={20} />
            <span>Referrals</span>
          </a>
        </Link>
      </div>
    </div>
  );
};

export default SidebarAccount;

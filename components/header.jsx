import { auth } from "@clerk/nextjs/server";
import { checkUser } from "@/lib/checkUser";
import { getUnreadCount } from "@/actions/split/notifications";
import { getUserAccounts } from "@/actions/dashboard";
import { SiteChrome } from "./layout/site-chrome";

/**
 * Loads what the page frame needs on the server, then hands it to the client
 * frame that picks the public top bar or the signed-in sidebar.
 */
const Header = async ({ children }) => {
  await checkUser();

  // getUnreadCount never throws - the header must not break because
  // notifications are unavailable.
  const unread = await getUnreadCount();
  const unreadCount = unread.success ? unread.data.count : 0;

  // The sidebar lists the user's accounts. Like the two calls above, this must
  // never throw: getUserAccounts throws when there is no session or the
  // database cannot be reached, and a throw here would take down every page
  // (including the landing page) instead of just leaving the list empty.
  const accounts = await loadSidebarAccounts();

  return (
    <SiteChrome accounts={accounts} unreadCount={unreadCount}>
      {children}
    </SiteChrome>
  );
};

async function loadSidebarAccounts() {
  try {
    const { userId } = await auth();
    if (!userId) return [];

    const accounts = await getUserAccounts();
    return accounts.map(({ id, name, balance, isDefault }) => ({
      id,
      name,
      balance,
      isDefault,
    }));
  } catch (error) {
    console.error("[header] Could not load sidebar accounts:", error.message);
    return [];
  }
}

export default Header;

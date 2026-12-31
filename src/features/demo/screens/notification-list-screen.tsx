import Link from "next/link";

import { SubHeader } from "@/features/demo/components/header";
import { Icon } from "@/features/demo/components/icon";
import { Screen } from "@/features/demo/components/screen";
import type { AppNotification } from "@/features/demo/data/notifications";

export function NotificationListScreen({ notifications }: { notifications: AppNotification[] }) {
  return (
    <Screen header={<SubHeader title="알림" />}>
      <ul className="pb-6">
        {notifications.map((notification) => (
          <li key={notification.title} className={notification.isUnread ? "bg-demo-chat" : ""}>
            {notification.href ? (
              <Link href={notification.href} className="block">
                <NotificationRow notification={notification} />
              </Link>
            ) : (
              <NotificationRow notification={notification} />
            )}
          </li>
        ))}
      </ul>
    </Screen>
  );
}

function NotificationRow({ notification }: { notification: AppNotification }) {
  return (
    <article className="flex gap-3 p-4">
      <span
        className={`flex size-10 shrink-0 items-center justify-center rounded-full ${notification.isUnread ? "bg-white" : "bg-demo-surface"}`}
      >
        <Icon
          name={notification.icon}
          size={20}
          className={notification.iconClassName ?? "text-demo-description"}
        />
      </span>
      <div className="flex flex-1 flex-col gap-0.5">
        <h2 className="text-title">{notification.title}</h2>
        <p className="text-body text-demo-description">{notification.text}</p>
        <p className="text-caption text-demo-caption">{notification.time}</p>
      </div>
    </article>
  );
}

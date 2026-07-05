import { ActionIcon, Flex, Image, Menu, Title } from "@mantine/core";
import { PiUserCircleLight } from "react-icons/pi";
import { MdHelpOutline, /*MdSettings,*/ MdLogout } from "react-icons/md";

export function Header() {
  return (
    <>
      <Flex
        align="center"
        justify="space-between"
        bg="white"
        w="100%"
        h="48px"
        p="sm"
        style={{ borderBottom: '1px solid var(--mantine-color-gray-3)' }}
      >
        <Flex align="center" gap={4}>
          <Image src="/logo.png" h={32} w={32} />
          <Title order={1} size="lg">Advanced Dashboard for note</Title>
        </Flex>
        <Menu shadow="md" width={200}>
          <Menu.Target>
            <ActionIcon color="teal" variant="transparent" aria-label="user">
              <PiUserCircleLight style={{ width: '100%', height: '100%' }} />
            </ActionIcon>
          </Menu.Target>

          <Menu.Dropdown>
            <Menu.Item leftSection={<MdHelpOutline />} onClick={() => chrome.tabs.create({ url: `${process.env.VITE_WEB_APP_URL}/help` })}>
              使い方
            </Menu.Item>
            {/** 
            <Menu.Item leftSection={<MdSettings />} onClick={() => setPage("settings")}}>
              設定
            </Menu.Item>
            */}

            <Menu.Divider />
            <Menu.Item
              leftSection={<MdLogout />}
              onClick={() => chrome.tabs.create({ url: `${process.env.VITE_WEB_APP_URL}/logout` })}
            >
              ログアウト
            </Menu.Item>
          </Menu.Dropdown>
        </Menu>
      </Flex>
    </>
  )
}
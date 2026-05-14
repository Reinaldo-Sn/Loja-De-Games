import { useState } from "react";
import {
    MdManageAccounts, MdOutlineSecurity, MdOutlinePalette,
    MdOutlineNotifications, MdOutlineGamepad, MdWarning,
} from "react-icons/md";
import {
    Wrapper, PageHeader, SettingsLayout, SettingsNav, NavItem, NeuralSync,
    ContentArea, ContentSection, SectionHeader, EditProfileBtn,
    AccountGrid, FieldsCol, FieldRow, AvatarBlock,
    SwatchRow, Swatch, SliderField, ToggleRow, Toggle, DangerZone,
} from "./style";

type SettingsTab = "account" | "privacy" | "interface" | "notifications" | "input";

const NAV_ITEMS: { key: SettingsTab; label: string; icon: React.ReactNode }[] = [
    { key: "account",       label: "Account Management",  icon: <MdManageAccounts />    },
    { key: "privacy",       label: "Privacy & Security",  icon: <MdOutlineSecurity />   },
    { key: "interface",     label: "Interface & Neon",    icon: <MdOutlinePalette />    },
    { key: "notifications", label: "Neural Notifications",icon: <MdOutlineNotifications /> },
    { key: "input",         label: "Input & Control",     icon: <MdOutlineGamepad />    },
];

const SWATCHES = [
    { color: "#00DBE9", active: true  },
    { color: "#7701D0", active: false },
    { color: "#FF8B70", active: false },
    { color: "#ffffff", active: false },
    { color: "#4a5568", active: false },
];

export const CommunitySettings = () => {
    const [activeTab, setActiveTab] = useState<SettingsTab>("account");

    return (
        <Wrapper>
            <PageHeader>
                <h2>SYSTEM CONFIGURATION</h2>
                <p>Modify your neural link parameters, interface aesthetics, and security protocols to optimize your AETHER experience.</p>
            </PageHeader>

            <SettingsLayout>
                <SettingsNav>
                    {NAV_ITEMS.map(item => (
                        <NavItem key={item.key} $active={activeTab === item.key} onClick={() => setActiveTab(item.key)}>
                            {item.icon} {item.label}
                        </NavItem>
                    ))}
                    <NeuralSync>
                        <div className="label">NEURAL SYNC</div>
                        <div className="bar"><div className="fill" /></div>
                        <div className="status">OPTIMIZED</div>
                    </NeuralSync>
                </SettingsNav>

                <ContentArea>
                    {activeTab === "account" && (
                        <>
                            <ContentSection>
                                <SectionHeader>
                                    <div className="info">
                                        <h3>Account Core</h3>
                                        <p>Manage your primary identity and linked systems.</p>
                                    </div>
                                    <EditProfileBtn>EDIT PROFILE</EditProfileBtn>
                                </SectionHeader>

                                <AccountGrid>
                                    <FieldsCol>
                                        <FieldRow>
                                            <label>DISPLAY NAME</label>
                                            <input type="text" defaultValue="VOID_WALKER" />
                                        </FieldRow>
                                        <FieldRow>
                                            <label>NEURAL EMAIL</label>
                                            <input type="email" defaultValue="j.dane@aether.link" />
                                        </FieldRow>
                                    </FieldsCol>
                                    <AvatarBlock>
                                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Avatar" />
                                        <span>SYNCED TO NEURAL LINK</span>
                                    </AvatarBlock>
                                </AccountGrid>
                            </ContentSection>

                            <ContentSection>
                                <SectionHeader>
                                    <div className="info">
                                        <h3>Interface & Neon Intensity</h3>
                                        <p>Adjust the luminosity and chromatic scale of your HUD.</p>
                                    </div>
                                </SectionHeader>

                                <SwatchRow>
                                    <div className="label">PRIMARY CHROMATIC SYNC</div>
                                    <div className="swatches">
                                        {SWATCHES.map((s, i) => (
                                            <Swatch key={i} $color={s.color} $active={s.active} />
                                        ))}
                                    </div>
                                </SwatchRow>

                                <SliderField>
                                    <div className="meta"><span>NEURAL GLOW INTENSITY</span><span>85%</span></div>
                                    <input type="range" defaultValue={85} min={0} max={100} />
                                </SliderField>

                                <SliderField>
                                    <div className="meta"><span>UI GLASS OPACITY</span><span>70%</span></div>
                                    <input type="range" defaultValue={70} min={0} max={100} />
                                </SliderField>

                                <ToggleRow>
                                    <div className="info">
                                        <h5>Kinetic Motion Elements</h5>
                                        <span>Enable subtle background particles and UI motion.</span>
                                    </div>
                                    <Toggle defaultChecked />
                                </ToggleRow>

                                <ToggleRow>
                                    <div className="info">
                                        <h5>Compact Command HUB</h5>
                                        <span>Reduce sidebar and header footprint for focused gameplay.</span>
                                    </div>
                                    <Toggle />
                                </ToggleRow>
                            </ContentSection>

                            <DangerZone>
                                <div className="info">
                                    <MdWarning />
                                    <div>
                                        <h4>TERMINATION PROTOCOLS</h4>
                                        <p>This will permanently sever your neural link and delete all stored achievements and metadata. This action is irreversible.</p>
                                    </div>
                                </div>
                                <button>DELETE IDENTITY</button>
                            </DangerZone>
                        </>
                    )}

                    {activeTab !== "account" && (
                        <ContentSection>
                            <SectionHeader>
                                <div className="info">
                                    <h3>{NAV_ITEMS.find(n => n.key === activeTab)?.label}</h3>
                                    <p>This module is currently offline. Neural synchronization required.</p>
                                </div>
                            </SectionHeader>
                        </ContentSection>
                    )}
                </ContentArea>
            </SettingsLayout>
        </Wrapper>
    );
};

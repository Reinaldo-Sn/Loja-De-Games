import { useState } from "react";
import { CommunityTemplate } from "../../templates/CommunityTemplate/main";
import { UserSidebar } from "../../organisms/UserSidebar/main";
import { CommunityRightBar } from "../../organisms/CommunityRightBar/main";
import { CreatePostBox } from "../../molecules/CreatePostBox/main";
import { CommunityPost } from "../../molecules/CommunityPost/main";
import { CommunityRecent } from "../../organisms/CommunityRecent/main";
import { CommunityActive } from "../../organisms/CommunityActive/main";
import { CommunityAchievements } from "../../organisms/CommunityAchievements/main";
import { CommunitySettings } from "../../organisms/CommunitySettings/main";
import { posts } from "../../../data/posts";

type SectionKey = "friends" | "recent" | "active" | "achievements" | "settings";

const Community = () => {
    const [activeSection, setActiveSection] = useState<SectionKey>("friends");

    const renderFeed = () => {
        switch (activeSection) {
            case "friends":
                return (
                    <>
                        <CreatePostBox />
                        {posts.map(post => (
                            <CommunityPost key={post.id} {...post} />
                        ))}
                    </>
                );
            case "recent":       return <CommunityRecent />;
            case "active":       return <CommunityActive />;
            case "achievements": return <CommunityAchievements />;
            case "settings":     return <CommunitySettings />;
        }
    };

    return (
        <CommunityTemplate
            sidebarLeft={
                <UserSidebar
                    activeItem={activeSection}
                    onSelect={setActiveSection}
                />
            }
            feed={renderFeed()}
            sidebarRight={<CommunityRightBar />}
        />
    );
};

export default Community;

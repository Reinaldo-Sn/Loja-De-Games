import { MdOutlineThumbUp, MdOutlineChatBubbleOutline, MdOutlineShare, MdMoreHoriz, MdStar, MdStarBorder } from "react-icons/md";
import { PostContainer, PostContent, PostHeader, PostInteractions, PostReview } from "./style";

type PostProps = {
    type: "social" | "review";
    author: string;
    avatar: string;
    rank?: string;
    time: string;
    location?: string;
    content: string;
    image?: string;
    likes: number;
    comments: number;
    title?: string;
    rating?: number;
    tags?: string[];
};

export const CommunityPost = (props: PostProps) => {
    return (
        <PostContainer>
            <PostHeader>
                <div className="user-info">
                    <img src={props.avatar} alt={props.author} />
                    <div className="name-meta">
                        <div className="name-row">
                            <h4>{props.author}</h4>
                            {props.rank && <span className="rank">{props.rank}</span>}
                        </div>
                        <div className="meta">
                            {props.time} • {props.location}
                        </div>
                    </div>
                </div>
                <MdMoreHoriz className="more" />
            </PostHeader>

            {props.type === "social" ? (
                <PostContent>
                    <p>{props.content}</p>
                    {props.image && <img src={props.image} alt="Post media" />}
                </PostContent>
            ) : (
                <PostReview>
                    <div className="rating">
                        {[1, 2, 3, 4, 5].map((s) => (
                            s <= (props.rating || 0) ? <MdStar key={s} /> : <MdStarBorder key={s} />
                        ))}
                    </div>
                    <h4>{props.title}</h4>
                    <p>{props.content}</p>
                    <div className="tags">
                        {props.tags?.map(tag => <span key={tag}>#{tag}</span>)}
                    </div>
                </PostReview>
            )}

            <PostInteractions>
                <div className="left">
                    <div><MdOutlineThumbUp /> {props.likes}</div>
                    <div><MdOutlineChatBubbleOutline /> {props.comments}</div>
                </div>
                <MdOutlineShare className="share" />
            </PostInteractions>
        </PostContainer>
    );
};

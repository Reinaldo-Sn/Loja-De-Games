import { MdOutlineImage, MdOutlineVideocam, MdOutlineLabel, MdSend } from "react-icons/md";
import { PostBoxContainer, PostBoxFooter, PostBoxHeader } from "./style";

export const CreatePostBox = () => {
    return (
        <PostBoxContainer>
            <PostBoxHeader>
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
                <textarea placeholder="Partilhe a sua última conquista ou pensamento..." />
            </PostBoxHeader>
            <PostBoxFooter>
                <div className="actions">
                    <MdOutlineImage title="Adicionar imagem" />
                    <MdOutlineVideocam title="Adicionar vídeo" />
                    <MdOutlineLabel title="Adicionar tag" />
                </div>
                <button>
                    <MdSend /> Publicar
                </button>
            </PostBoxFooter>
        </PostBoxContainer>
    );
};

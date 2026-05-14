import { MdOutlineGroups, MdOutlineTrendingUp, MdCloudQueue, MdOutlinePrecisionManufacturing } from "react-icons/md";
import { GroupItem, RightBarContainer, SectionCard, TrendingItem } from "./style";

export const CommunityRightBar = () => {
    return (
        <RightBarContainer>
            <SectionCard>
                <h4><MdOutlineGroups /> Grupos Ativos</h4>
                <GroupItem>
                    <div className="icon"><MdCloudQueue /></div>
                    <div className="info">
                        <h5>Speedrunners PT</h5>
                        <span>1.2k online agora</span>
                    </div>
                    <button>Entrar</button>
                </GroupItem>
                <GroupItem>
                    <div className="icon"><MdOutlinePrecisionManufacturing /></div>
                    <div className="info">
                        <h5>Mecha Builders</h5>
                        <span>845 online agora</span>
                    </div>
                    <button>Entrar</button>
                </GroupItem>
            </SectionCard>

            <SectionCard>
                <h4><MdOutlineTrendingUp /> Fóruns em Alta</h4>
                <TrendingItem>
                    <span className="number">01</span>
                    <div className="content">
                        <h5>Update 2.4 - Notas do Patch</h5>
                        <span>5.4k interações</span>
                    </div>
                </TrendingItem>
                <TrendingItem>
                    <span className="number">02</span>
                    <div className="content">
                        <h5>Torneio Ibérico de Inverno</h5>
                        <span>3.2k interações</span>
                    </div>
                </TrendingItem>
                <TrendingItem>
                    <span className="number">03</span>
                    <div className="content">
                        <h5>Procura-se Tank para Raid</h5>
                        <span>1.1k interações</span>
                    </div>
                </TrendingItem>
            </SectionCard>
        </RightBarContainer>
    );
};

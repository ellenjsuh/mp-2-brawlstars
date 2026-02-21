import styled from 'styled-components';
import type {BrawlerProps} from "../interfaces/BrawlerProps.ts";

const BrawlerPreviewDiv = styled.div <{byColor : string}>`
    margin: 10px;
    padding: 4px;
    width: 400px;
    text-align: center;
    background-color: ${(props) => props.byColor};
`;

export default function BrawlerPreview({brawler} : {brawler: BrawlerProps}) {
    return (
        <BrawlerPreviewDiv byColor={brawler.rarity.color}>
            <h3>{brawler.name}</h3>
            <p>{brawler.class.name}</p>
            <p>{brawler.rarity.name}</p>
            <img src={brawler.imageUrl2} alt="${brawler.name}" width='200px' height='auto'/>
            <p>{brawler.description}</p>
        </BrawlerPreviewDiv>
    );
}
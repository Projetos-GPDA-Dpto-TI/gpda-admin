import { styled } from "@stitches/react";
import { theme } from "@global-libs/theme";

const CardItemTable = (props) => {
  return (
    <Container>
      {props.title ? <Title>{props.title}</Title> : <></>}
      <Content>
        {props.img && props.img.length > 0 ? <Image src={props.img} alt={'fck'} /> : <></>}
        {props.fields.map((item, idx) => (
          <RowData key={idx}>
            <div>{item.field}:</div>
            <div>{item.value}</div>
          </RowData>
        ))}
        {props.action && props.action ? (
          <RowData>
            <div>Açōes:</div>
            <div className="w-full">{props.children}</div>
          </RowData>
        ) : (
          <></>
        )}
      </Content>
    </Container>
  );
};

export default CardItemTable;

const Container = styled(`div`, {
  backgroundColor: theme.colors.white,
  padding: `1em 0`,
  margin: `1em`,
  borderRadius: `0.3em`,
  border: `1.5px solid #eee !important`,
  "@media (min-width: 800px)": {
    display: `none`,
  },
});

const Title = styled(`div`, {
  borderBottom: `1.5px solid #fca562 !important`,
  padding: `0 1em 1em 1em`,
  color: `#fca562`,
  fontWeight: `bold`,
});

const Content = styled(`div`, {
  display: `flex`,
  flexDirection: `column`,
  padding: `0.5em 1em 0 1em`,
  "& img": {
    alignSelf: `center`,
  },
});

const Image = styled(`img`, {
  maxWidth: `90px`,
  maxHeight: `90px`,
});

const RowData = styled(`div`, {
  display: `flex`,
  justifyContent: `space-between`,
  alignItems: `center`,
  padding: `0.5em 0`,
  fontSize: `15px`,

  "& div:first-child": {
    color: `#8c8c8c`,
    fontWeight: `bold`,
    border: `none !important`,
  },

  "& div:last-child": {
    "@media (max-width: 800px)": {
      minWidth: `120px`,
      textAlign: `right`,
      fontSize: `13px`,
      display: `flex`,
      justifyContent: `flex-end`,
    },
    "@media (max-width: 500px)": {
      maxWidth: `120px`,
      textAlign: `right`,
      fontSize: `13px`,
      display: `flex`,
      justifyContent: `flex-end`,
    },
  },
});

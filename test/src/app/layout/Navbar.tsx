import React from "react";
import { Button, Container, Menu, MenuItem } from "semantic-ui-react";
 
interface props {
  OpenForm: (id:string) =>void;

}


export default function Navbar(props:props) {
  return (
    <Menu inverted fixed="top">
      <Container>
        <Menu.Item header>
            <img src="/assats/logo.png" alt="logo"/>
            Reactivites
        </Menu.Item>

        <Menu.Item name="Activites"> Activites </Menu.Item>

        <Menu.Item name="Activites">
            <Button positive content="Create Activity" onClick={()=>props.OpenForm('0')} /></Menu.Item>
      </Container>
    </Menu>
  );
}

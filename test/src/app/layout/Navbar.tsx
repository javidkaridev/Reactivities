import {  Button, Container, Menu } from "semantic-ui-react";
import { useStore } from "../stores/Store";
 
 
export default function Navbar() {
  const {ActivityStore}=useStore();

  return (
    <Menu inverted fixed="top">
      <Container>
        <Menu.Item header>
            <img src="/assats/logo.png" alt="logo"/>
            Reactivites
        </Menu.Item>

        <Menu.Item name="Activites"> Activites </Menu.Item>

        <Menu.Item name="Activites">
            <Button positive content="Create Activity" onClick={()=>ActivityStore.OpenForm()} />
            </Menu.Item>
      </Container>
    </Menu>
  );
}

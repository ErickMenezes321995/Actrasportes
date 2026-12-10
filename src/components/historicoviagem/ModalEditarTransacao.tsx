import React from "react";
import {
  Button,
  FormControl,
  FormLabel,
  Grid,
  GridItem,
  Input,
  InputGroup,
  InputLeftElement,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Select,
  Textarea,
} from "@chakra-ui/react";

export type TipoTransacaoEditavel = "Receita" | "Despesa" | "Adiantamento";

export interface DadosEdicaoTransacao {
  data: string;
  descricao: string;
  tipo: TipoTransacaoEditavel;
  valor: string;
  responsavel: string;
}

interface Props {
  isOpen: boolean;
  dados: DadosEdicaoTransacao;
  isSalvando: boolean;
  onClose: () => void;
  onChange: (dados: DadosEdicaoTransacao) => void;
  onSalvar: () => void;
}

const ModalEditarTransacao: React.FC<Props> = ({
  isOpen,
  dados,
  isSalvando,
  onClose,
  onChange,
  onSalvar,
}) => (
  <Modal isOpen={isOpen} onClose={onClose} size="xl">
    <ModalOverlay />
    <ModalContent borderRadius="4px" border="1px solid #a3bde3" boxShadow="0 2px 8px rgba(0,0,0,0.15)">
      <ModalHeader
        bg="#dfeaf5"
        borderBottom="1px solid #a3bde3"
        py={2}
        px={3}
        fontSize="15px"
        fontWeight="600"
        color="#15457b"
        fontFamily="Arial, sans-serif"
      >
        Editar lançamento
      </ModalHeader>
      <ModalCloseButton
        _hover={{ color: "#15457b", bg: "#c5d5e6" }}
        borderRadius="3px"
        size="sm"
        mt={1}
        mr={1}
      />
      <ModalBody pb={4} px={4} pt={4} maxH="70vh" overflowY="auto">
        <Grid templateColumns="1fr 1fr" gap={4}>
          <GridItem colSpan={2}>
            <FormControl isRequired mb={2}>
              <FormLabel fontSize="12px" fontWeight="600" color="#666666" mb={1}>Data</FormLabel>
              <Input
                type="date"
                value={dados.data}
                onChange={(event) => onChange({ ...dados, data: event.target.value })}
                fontSize="13px"
                border="1px solid #d0d0d0"
                borderRadius="3px"
                height="32px"
                _focus={{ borderColor: "#a3bde3", boxShadow: "0 0 0 1px #a3bde3" }}
              />
            </FormControl>
          </GridItem>

          <GridItem colSpan={2}>
            <FormControl isRequired mb={2}>
              <FormLabel fontSize="12px" fontWeight="600" color="#666666" mb={1}>Descrição</FormLabel>
              <Textarea
                placeholder="Descrição do lançamento"
                value={dados.descricao}
                onChange={(event) => onChange({ ...dados, descricao: event.target.value })}
                minH="120px"
                fontSize="13px"
                border="1px solid #d0d0d0"
                borderRadius="3px"
                _focus={{ borderColor: "#a3bde3", boxShadow: "0 0 0 1px #a3bde3" }}
              />
            </FormControl>
          </GridItem>

          <GridItem colSpan={2}>
            <FormControl isRequired mb={2}>
              <FormLabel fontSize="12px" fontWeight="600" color="#666666" mb={1}>Tipo</FormLabel>
              <Select
                value={dados.tipo}
                onChange={(event) => onChange({ ...dados, tipo: event.target.value as TipoTransacaoEditavel })}
                fontSize="13px"
                border="1px solid #d0d0d0"
                borderRadius="3px"
                height="32px"
                _focus={{ borderColor: "#a3bde3", boxShadow: "0 0 0 1px #a3bde3" }}
              >
                <option value="Receita">Receita</option>
                <option value="Despesa">Despesa</option>
                <option value="Adiantamento">Adiantamento</option>
              </Select>
            </FormControl>
          </GridItem>

          <GridItem colSpan={2}>
            <FormControl isRequired mb={2}>
              <FormLabel fontSize="12px" fontWeight="600" color="#666666" mb={1}>Valor</FormLabel>
              <InputGroup>
                <InputLeftElement pointerEvents="none" height="40px" fontSize="14px" color="gray.500">
                  R$
                </InputLeftElement>
                <Input
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={dados.valor}
                  onChange={(event) => onChange({ ...dados, valor: event.target.value })}
                  height="40px"
                  fontSize="14px"
                  borderRadius="6px"
                  borderColor="gray.300"
                  pl="40px"
                  pr="12px"
                  _hover={{ borderColor: "gray.400" }}
                  _focus={{ borderColor: "blue.400", boxShadow: "0 0 0 1px var(--chakra-colors-blue-400)" }}
                />
              </InputGroup>
            </FormControl>
          </GridItem>

          <GridItem colSpan={2}>
            <FormControl isRequired mb={2}>
              <FormLabel fontSize="12px" fontWeight="600" color="#666666" mb={1}>Responsável</FormLabel>
              <Input
                placeholder="Nome do responsável"
                value={dados.responsavel}
                onChange={(event) => onChange({ ...dados, responsavel: event.target.value })}
                fontSize="13px"
                border="1px solid #d0d0d0"
                borderRadius="3px"
                height="32px"
                _focus={{ borderColor: "#a3bde3", boxShadow: "0 0 0 1px #a3bde3" }}
              />
            </FormControl>
          </GridItem>
        </Grid>
      </ModalBody>
      <ModalFooter bg="#f5f5f5" borderTop="1px solid #e0e0e0" py={3} px={4} borderRadius="0 0 4px 4px">
        <Button
          onClick={onClose}
          bg="#f0f0f0"
          color="#666666"
          border="1px solid #d0d0d0"
          borderRadius="3px"
          fontWeight="normal"
          _hover={{ bg: "#e5e5e5" }}
          fontSize="13px"
          height="28px"
          px={4}
          mr={2}
          isDisabled={isSalvando}
        >
          Cancelar
        </Button>
        <Button
          onClick={onSalvar}
          bg="#e6f4e6"
          color="#2a6b2a"
          border="1px solid #9ecf9e"
          borderRadius="3px"
          fontWeight="normal"
          _hover={{ bg: "#d5e8d5" }}
          fontSize="13px"
          height="28px"
          px={4}
          _disabled={{ bg: "#f0f0f0", color: "#999999", borderColor: "#d0d0d0", cursor: "not-allowed" }}
          isLoading={isSalvando}
        >
          Salvar
        </Button>
      </ModalFooter>
    </ModalContent>
  </Modal>
);

export default ModalEditarTransacao;

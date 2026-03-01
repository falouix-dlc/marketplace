"use client";

import { useState } from "react";
import {
  Box,
  Button,
  Input,
  Stack,
  Heading,
  Text,
  HStack,
  Icon,
  Flex,
  Container,
  Separator,
} from "@chakra-ui/react";
import { 
  FaGoogle, 
  FaFacebookF,
  FaApple,
  FaEnvelope,
  FaLock,
  FaArrowRight,
  FaShoppingBag
} from "react-icons/fa";
import { toaster } from "../components/ui/toaster";
import { apiClient } from "../services/api";
import { LoginResponse } from "../types/user";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data: LoginResponse = await apiClient.login(email, password);
      toaster.create({
        description: `Welcome back ${data.user.name}`,
        type: "success",
      });
    } catch (error: any) {
      toaster.create({
        description: error?.response?.data?.message || "Invalid credentials",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = (provider: string) => {
    toaster.create({
      description: `${provider} login coming soon`,
      type: "info",
    });
  };

  return (
    <Flex minH="100vh">
      {/* Left Side - Clean Branding */}
      <Box
        display={{ base: "none", lg: "flex" }}
        flex="1"
        bg="gray.900"
        position="relative"
        overflow="hidden"
      >
        {/* Subtle gradient overlay */}
        <Box
          position="absolute"
          inset="0"
          bgGradient="linear(to-br, gray.800, gray.900)"
        />
        
        {/* Abstract shapes */}
        <Box
          position="absolute"
          top="20%"
          left="10%"
          w="64"
          h="64"
          bg="blue.500"
          borderRadius="full"
          opacity="0.1"
          filter="blur(80px)"
        />
        <Box
          position="absolute"
          bottom="10%"
          right="10%"
          w="96"
          h="96"
          bg="purple.600"
          borderRadius="full"
          opacity="0.08"
          filter="blur(100px)"
        />

        <Flex
          direction="column"
          justify="center"
          px="16"
          position="relative"
          zIndex="1"
          color="white"
        >
          <HStack mb="8">
            <Icon as={FaShoppingBag} boxSize="8" color="blue.400" />
            <Heading size="xl" fontWeight="semibold" color="white">UniMarket</Heading>
          </HStack>

          <Text fontSize="2xl" fontWeight="medium" mb="4" maxW="md" lineHeight="short" color="white">
            Everything you need,{" "}
            <Text as="span" color="blue.400">
              all in one place
            </Text>
          </Text>
          
          <Text fontSize="md" color="gray.400" mb="12" maxW="sm" lineHeight="relaxed">
            Book appointments, order products, and manage reservations seamlessly.
          </Text>

          <Stack gap="6">
            <HStack gap="4">
              <Box w="12" h="12" bg="whiteAlpha.100" borderRadius="xl" display="flex" alignItems="center" justifyContent="center">
                <Text fontSize="xl" fontWeight="bold" color="blue.400">500+</Text>
              </Box>
              <Stack gap="0">
                <Text fontWeight="medium" color="white">Categories</Text>
                <Text fontSize="sm" color="gray.400">From dining to home services</Text>
              </Stack>
            </HStack>

            <HStack gap="4">
              <Box w="12" h="12" bg="whiteAlpha.100" borderRadius="xl" display="flex" alignItems="center" justifyContent="center">
                <Text fontSize="xl" fontWeight="bold" color="blue.400">50k+</Text>
              </Box>
              <Stack gap="0">
                <Text fontWeight="medium" color="white">Verified Providers</Text>
                <Text fontSize="sm" color="gray.400">Background checked professionals</Text>
              </Stack>
            </HStack>

            <HStack gap="4">
              <Box w="12" h="12" bg="whiteAlpha.100" borderRadius="xl" display="flex" alignItems="center" justifyContent="center">
                <Text fontSize="xl" fontWeight="bold" color="blue.400">2M+</Text>
              </Box>
              <Stack gap="0">
                <Text fontWeight="medium" color="white">Active Users</Text>
                <Text fontSize="sm" color="gray.400">Trusted by millions</Text>
              </Stack>
            </HStack>
          </Stack>
        </Flex>
      </Box>

      {/* Right Side - Login Form */}
      <Flex
        flex="1"
        align="center"
        justify="center"
        p={{ base: "6", md: "12" }}
        bg="gray.50"
      >
        <Container maxW="md">
          <Box bg="white" p="8" borderRadius="2xl" shadow="sm" border="1px" borderColor="gray.200">
            <Stack gap="6">
              <Stack gap="1">
                <Heading size="lg" color="gray.900" fontWeight="semibold">Sign in</Heading>
                <Text color="gray.500" fontSize="sm">Enter your credentials to access your account</Text>
              </Stack>

              <form onSubmit={handleLogin}>
                <Stack gap="4">
                  <Stack gap="1.5">
                    <Text fontSize="sm" fontWeight="medium" color="gray.700">
                      Email
                    </Text>
                    <Input
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      size="lg"
                      borderRadius="lg"
                      borderColor="gray.300"
                      color="gray.900"
                      _focus={{ borderColor: "blue.500", boxShadow: "0 0 0 1px blue.500" }}
                    />
                  </Stack>

                  <Stack gap="1.5">
                    <HStack justify="space-between">
                      <Text fontSize="sm" fontWeight="medium" color="gray.700">
                        Password
                      </Text>
                      <Button
                        variant="ghost"
                        size="sm"
                        color="blue.600"
                        fontWeight="medium"
                        _hover={{ color: "blue.700" }}
                      >
                        Forgot password?
                      </Button>
                    </HStack>
                    <Input
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      size="lg"
                      borderRadius="lg"
                      borderColor="gray.300"
                      color="gray.900"
                      _focus={{ borderColor: "blue.500", boxShadow: "0 0 0 1px blue.500" }}
                    />
                  </Stack>

                  <Button
                    type="submit"
                    loading={loading}
                    size="lg"
                    bg="gray.900"
                    color="white"
                    borderRadius="lg"
                    mt="2"
                    _hover={{ bg: "gray.800" }}
                    fontWeight="medium"
                  >
                    Sign in
                  </Button>
                </Stack>
              </form>

              <HStack>
                <Separator flex="1" borderColor="gray.200" />
                <Text fontSize="sm" color="gray.400">or continue with</Text>
                <Separator flex="1" borderColor="gray.200" />
              </HStack>

              <Stack gap="3">
                <Button
                  leftIcon={<Icon as={FaGoogle} />}
                  variant="outline"
                  onClick={() => handleSocialLogin("Google")}
                  size="lg"
                  borderRadius="lg"
                  borderColor="gray.300"
                  color="gray.700"
                  _hover={{ bg: "gray.50" }}
                >
                  Google
                </Button>

                <Button
                  leftIcon={<Icon as={FaFacebookF} />}
                  bg="#1877F2"
                  color="white"
                  onClick={() => handleSocialLogin("Facebook")}
                  size="lg"
                  borderRadius="lg"
                  _hover={{ bg: "#166fe5" }}
                >
                  Facebook
                </Button>

                <Button
                  leftIcon={<Icon as={FaApple} />}
                  bg="black"
                  color="white"
                  onClick={() => handleSocialLogin("Apple")}
                  size="lg"
                  borderRadius="lg"
                  _hover={{ bg: "gray.800" }}
                >
                  Apple
                </Button>
              </Stack>

              <Text textAlign="center" fontSize="sm" color="gray.600">
                Don't have an account?{" "}
                <Button
                  variant="link"
                  color="blue.600"
                  fontWeight="semibold"
                  size="sm"
                  _hover={{ color: "blue.700" }}
                >
                  Create account
                </Button>
              </Text>
            </Stack>
          </Box>

          <Text textAlign="center" fontSize="xs" color="gray.400" mt="6">
            By signing in, you agree to our Terms and Privacy Policy
          </Text>
        </Container>
      </Flex>
    </Flex>
  );
}
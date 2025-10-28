using EmployeeAdminPortal.Data;
using EmployeeAdminPortal.Models;
using EmployeeAdminPortal.Models.Entities;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace EmployeeAdminPortal.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductController : ControllerBase
    {
        private readonly ApplicationDbContext dbContext;

        public ProductController(ApplicationDbContext dbContext)
        {
            this.dbContext = dbContext;
        }

        [HttpGet]

        public IActionResult GetAllProducts()
        {
            var products = dbContext.Products.ToList();

            return Ok(products);
        }

        [HttpPost]

        public IActionResult AddProbuct(AddProductDto addProductDto)
        {
            var productEntity = new Product()
            {
                ProductName = addProductDto.ProductName,
                Price = addProductDto.Price,
            };
            dbContext.Products.Add(productEntity);
            dbContext.SaveChanges();
            return Ok(productEntity);

        }

        [HttpGet]
        [Route("{id:Guid}")]

        public IActionResult ViewById(Guid id)
        {
            var product = dbContext.Products.Find(id);

            if (product == null)
            {
                return NotFound();
            }
            return Ok(product);
        }

        [HttpPut]
        [Route("{id:Guid}")]

        public IActionResult UpdateProduct(Guid id, UpdateProductDto updateProductDto)
        {
            var product = dbContext.Products.Find(id);
            if (product == null)
            {
                return NotFound();
            }
            product.ProductName = updateProductDto.ProductName;
            product.Price = updateProductDto.Price;

            dbContext.SaveChanges();
            return Ok(product);

        }

        [HttpDelete]
        [Route("{id:guid}")]

        public IActionResult DeleteProduct(Guid id)
        {
            var product = dbContext.Products.Find(id);
            if (product == null)
            {
                return NotFound();
            }
            dbContext.Products.Remove(product);
            dbContext.SaveChanges();
            return Ok();
        }
    }
}
